<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    use HasFactory;

    protected $fillable = [
        'reference', 'client_name', 'email', 'phone', 'product_interest',
        'message', 'status', 'priority', 'estimated_value', 'source', 'followed_up_at',
    ];

    protected $casts = [
        'estimated_value' => 'decimal:2',
        'followed_up_at' => 'datetime',
    ];
}
