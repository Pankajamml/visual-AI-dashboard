<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Enquiry::query();

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('client_name', 'like', "%{$request->search}%")
                  ->orWhere('reference', 'like', "%{$request->search}%")
                  ->orWhere('product_interest', 'like', "%{$request->search}%");
            });
        }

        $enquiries = $query->orderByDesc('created_at')->paginate(15);

        return response()->json($enquiries);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'client_name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'nullable|string',
            'product_interest' => 'required|string',
            'message' => 'nullable|string',
            'priority' => 'in:low,medium,high',
            'estimated_value' => 'nullable|numeric',
            'source' => 'nullable|string',
        ]);

        $data['reference'] = 'ENQ-' . strtoupper(uniqid());

        $enquiry = Enquiry::create($data);

        return response()->json($enquiry, 201);
    }

    public function show(Enquiry $enquiry): JsonResponse
    {
        return response()->json($enquiry);
    }

    public function update(Request $request, Enquiry $enquiry): JsonResponse
    {
        $data = $request->validate([
            'status' => 'in:new,in_progress,quoted,won,lost',
            'priority' => 'in:low,medium,high',
            'estimated_value' => 'nullable|numeric',
            'followed_up_at' => 'nullable|date',
        ]);

        $enquiry->update($data);

        return response()->json($enquiry);
    }

    public function destroy(Enquiry $enquiry): JsonResponse
    {
        $enquiry->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function stats(): JsonResponse
    {
        $stats = [
            'total' => Enquiry::count(),
            'new' => Enquiry::where('status', 'new')->count(),
            'in_progress' => Enquiry::where('status', 'in_progress')->count(),
            'won' => Enquiry::where('status', 'won')->count(),
            'lost' => Enquiry::where('status', 'lost')->count(),
            'total_value' => Enquiry::where('status', 'won')->sum('estimated_value'),
            'monthly' => Enquiry::selectRaw("strftime('%Y-%m', created_at) as month, count(*) as count")
                ->groupBy('month')
                ->orderBy('month')
                ->get(),
        ];

        return response()->json($stats);
    }
}
