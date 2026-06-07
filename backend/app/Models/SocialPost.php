<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SocialPost extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'content', 'platform', 'status',
        'scheduled_at', 'published_at', 'likes', 'comments',
        'shares', 'reach', 'image_url', 'ai_generated',
    ];

    protected $casts = [
        'scheduled_at' => 'datetime',
        'published_at' => 'datetime',
        'ai_generated' => 'boolean',
    ];
}
