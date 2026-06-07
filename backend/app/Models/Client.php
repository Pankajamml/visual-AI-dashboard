<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'company', 'email', 'phone', 'country', 'city',
        'status', 'tier', 'total_value', 'total_orders', 'last_contact_at', 'notes',
    ];

    protected $casts = [
        'total_value' => 'decimal:2',
        'last_contact_at' => 'datetime',
    ];
}
