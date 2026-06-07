<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use App\Models\Product;
use App\Models\SocialPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AiController extends Controller
{
    public function chat(Request $request): JsonResponse
    {
        $request->validate([
            'message' => 'required|string|max:1000',
        ]);

        $context = $this->buildContext();

        $response = Http::withHeaders([
            'x-api-key' => config('services.anthropic.api_key'),
            'anthropic-version' => '2023-06-01',
            'content-type' => 'application/json',
        ])->post('https://api.anthropic.com/v1/messages', [
            'model' => 'claude-haiku-4-5-20251001',
            'max_tokens' => 512,
            'system' => "You are a CRM dashboard assistant. Answer questions about the business data concisely. Current data summary:\n{$context}",
            'messages' => [
                ['role' => 'user', 'content' => $request->message],
            ],
        ]);

        if ($response->failed()) {
            return response()->json(['error' => 'AI service unavailable'], 503);
        }

        $reply = $response->json('content.0.text');

        return response()->json(['reply' => $reply]);
    }

    public function generatePostCaption(Request $request): JsonResponse
    {
        $request->validate([
            'product_name' => 'required|string',
            'platform' => 'required|in:facebook,instagram,linkedin,twitter',
        ]);

        $toneMap = [
            'instagram' => 'engaging and emoji-rich',
            'linkedin' => 'professional and business-focused',
            'facebook' => 'friendly and conversational',
            'twitter' => 'short, punchy, under 280 characters',
        ];

        $tone = $toneMap[$request->platform];

        $response = Http::withHeaders([
            'x-api-key' => config('services.anthropic.api_key'),
            'anthropic-version' => '2023-06-01',
            'content-type' => 'application/json',
        ])->post('https://api.anthropic.com/v1/messages', [
            'model' => 'claude-haiku-4-5-20251001',
            'max_tokens' => 300,
            'messages' => [
                [
                    'role' => 'user',
                    'content' => "Write a {$tone} social media post for {$request->platform} about this product: {$request->product_name}. Include a call to action.",
                ],
            ],
        ]);

        if ($response->failed()) {
            return response()->json(['error' => 'AI service unavailable'], 503);
        }

        return response()->json([
            'caption' => $response->json('content.0.text'),
            'platform' => $request->platform,
            'ai_generated' => true,
        ]);
    }

    private function buildContext(): string
    {
        $totalEnquiries = Enquiry::count();
        $newEnquiries = Enquiry::where('status', 'new')->count();
        $wonEnquiries = Enquiry::where('status', 'won')->count();
        $totalRevenue = Enquiry::where('status', 'won')->sum('estimated_value');
        $newLaunches = Product::where('is_new_launch', true)->count();
        $publishedPosts = SocialPost::where('status', 'published')->count();

        return "Total enquiries: {$totalEnquiries}, New: {$newEnquiries}, Won: {$wonEnquiries}, Revenue: \${$totalRevenue}, New product launches: {$newLaunches}, Published social posts: {$publishedPosts}.";
    }
}
