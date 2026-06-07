<?php

namespace App\Http\Controllers;

use App\Models\SocialPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SocialPostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = SocialPost::query();

        if ($request->filled('platform')) {
            $query->where('platform', $request->platform);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $posts = $query->orderByDesc('created_at')->paginate(15);

        return response()->json($posts);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'platform' => 'required|in:facebook,instagram,linkedin,twitter',
            'status' => 'in:draft,scheduled',
            'scheduled_at' => 'nullable|date',
            'ai_generated' => 'boolean',
        ]);

        $post = SocialPost::create($data);
        return response()->json($post, 201);
    }

    public function show(SocialPost $socialPost): JsonResponse
    {
        return response()->json($socialPost);
    }

    public function update(Request $request, SocialPost $socialPost): JsonResponse
    {
        $data = $request->validate([
            'title' => 'string|max:255',
            'content' => 'string',
            'status' => 'in:draft,scheduled,published,failed',
            'scheduled_at' => 'nullable|date',
        ]);

        $socialPost->update($data);
        return response()->json($socialPost);
    }

    public function destroy(SocialPost $socialPost): JsonResponse
    {
        $socialPost->delete();
        return response()->json(['message' => 'Deleted']);
    }

    public function stats(): JsonResponse
    {
        $stats = SocialPost::where('status', 'published')
            ->selectRaw('platform, sum(likes) as total_likes, sum(comments) as total_comments, sum(shares) as total_shares, sum(reach) as total_reach, count(*) as post_count')
            ->groupBy('platform')
            ->get();

        return response()->json($stats);
    }
}
