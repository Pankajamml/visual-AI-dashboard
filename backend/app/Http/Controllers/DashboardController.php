<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Enquiry;
use App\Models\Product;
use App\Models\SocialPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class DashboardController extends Controller
{
    public function kpis(): JsonResponse
    {
        $data = Cache::remember('dashboard_kpis', 300, function () {
            return [
                'total_enquiries' => Enquiry::count(),
                'new_enquiries' => Enquiry::where('status', 'new')->count(),
                'won_enquiries' => Enquiry::where('status', 'won')->count(),
                'total_revenue' => Enquiry::where('status', 'won')->sum('estimated_value'),
                'active_clients' => Client::where('status', 'active')->count(),
                'total_clients' => Client::count(),
                'new_launches' => Product::where('is_new_launch', true)->count(),
                'total_products' => Product::where('status', 'active')->count(),
                'published_posts' => SocialPost::where('status', 'published')->count(),
                'total_reach' => SocialPost::where('status', 'published')->sum('reach'),
            ];
        });

        return response()->json($data);
    }

    public function charts(): JsonResponse
    {
        $data = Cache::remember('dashboard_charts', 300, function () {
            $enquiriesByMonth = Enquiry::selectRaw("strftime('%Y-%m', created_at) as month, count(*) as count, sum(estimated_value) as value")
                ->where('created_at', '>=', now()->subMonths(6))
                ->groupBy('month')
                ->orderBy('month')
                ->get();

            $enquiriesByStatus = Enquiry::selectRaw('status, count(*) as count')
                ->groupBy('status')
                ->get();

            $topProducts = Product::orderByDesc('enquiry_count')
                ->limit(5)
                ->get(['name', 'enquiry_count', 'category']);

            $clientsByCountry = Client::selectRaw('country, count(*) as count')
                ->groupBy('country')
                ->orderByDesc('count')
                ->limit(8)
                ->get();

            $socialEngagement = SocialPost::where('status', 'published')
                ->selectRaw("platform, sum(likes) as likes, sum(comments) as comments, sum(shares) as shares")
                ->groupBy('platform')
                ->get();

            return compact(
                'enquiriesByMonth',
                'enquiriesByStatus',
                'topProducts',
                'clientsByCountry',
                'socialEngagement'
            );
        });

        return response()->json($data);
    }
}
