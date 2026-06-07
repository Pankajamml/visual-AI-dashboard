<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Client::query();

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        if ($request->filled('tier')) {
            $query->where('tier', $request->tier);
        }
        if ($request->filled('country')) {
            $query->where('country', $request->country);
        }
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%")
                  ->orWhere('company', 'like', "%{$request->search}%");
            });
        }

        $clients = $query->orderByDesc('total_value')->paginate(15);

        return response()->json($clients);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'company' => 'nullable|string',
            'email' => 'required|email|unique:clients',
            'phone' => 'nullable|string',
            'country' => 'nullable|string',
            'city' => 'nullable|string',
            'status' => 'in:active,inactive,prospect',
            'tier' => 'in:standard,silver,gold,platinum',
        ]);

        $client = Client::create($data);
        return response()->json($client, 201);
    }

    public function show(Client $client): JsonResponse
    {
        return response()->json($client);
    }

    public function update(Request $request, Client $client): JsonResponse
    {
        $data = $request->validate([
            'status' => 'in:active,inactive,prospect',
            'tier' => 'in:standard,silver,gold,platinum',
            'notes' => 'nullable|string',
            'last_contact_at' => 'nullable|date',
        ]);

        $client->update($data);
        return response()->json($client);
    }

    public function destroy(Client $client): JsonResponse
    {
        $client->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
