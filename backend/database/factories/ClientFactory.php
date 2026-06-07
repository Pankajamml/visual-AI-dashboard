<?php

namespace Database\Factories;

use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Client>
 */
class ClientFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $countries = ['UAE', 'UAE', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Germany', 'UK', 'Netherlands'];
        $cities = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Riyadh', 'Doha', 'Kuwait City', 'Berlin', 'London', 'Amsterdam'];

        return [
            'name' => $this->faker->name(),
            'company' => $this->faker->company(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'country' => $this->faker->randomElement($countries),
            'city' => $this->faker->randomElement($cities),
            'status' => $this->faker->randomElement(['active', 'active', 'prospect', 'inactive']),
            'tier' => $this->faker->randomElement(['standard', 'standard', 'silver', 'gold', 'platinum']),
            'total_value' => $this->faker->randomFloat(2, 0, 250000),
            'total_orders' => $this->faker->numberBetween(0, 50),
            'last_contact_at' => $this->faker->dateTimeBetween('-60 days', 'now'),
            'notes' => $this->faker->optional(0.5)->sentence(),
            'created_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
        ];
    }
}
