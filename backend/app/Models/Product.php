<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'sku', 'category', 'description', 'price', 'stock',
        'is_new_launch', 'launch_date', 'status', 'image_url', 'enquiry_count',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_new_launch' => 'boolean',
        'launch_date' => 'date',
    ];
}
