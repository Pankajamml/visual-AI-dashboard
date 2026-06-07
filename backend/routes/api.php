<?php

use App\Http\Controllers\AiController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SocialPostController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Dashboard
    Route::get('/dashboard/kpis', [DashboardController::class, 'kpis']);
    Route::get('/dashboard/charts', [DashboardController::class, 'charts']);

    // Enquiries
    Route::get('/enquiries/stats', [EnquiryController::class, 'stats']);
    Route::apiResource('enquiries', EnquiryController::class);

    // Products
    Route::get('/products/new-launches', [ProductController::class, 'newLaunches']);
    Route::get('/products/categories', [ProductController::class, 'categories']);
    Route::apiResource('products', ProductController::class);

    // Social Posts
    Route::get('/social-posts/stats', [SocialPostController::class, 'stats']);
    Route::apiResource('social-posts', SocialPostController::class);

    // Clients
    Route::apiResource('clients', ClientController::class);

    // AI
    Route::post('/ai/chat', [AiController::class, 'chat']);
    Route::post('/ai/generate-caption', [AiController::class, 'generatePostCaption']);
});
