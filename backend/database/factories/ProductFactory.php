<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = ['Pumps', 'Valves', 'Control Systems', 'Conveyors', 'Safety Equipment', 'Lighting', 'Instrumentation'];
        $isNewLaunch = $this->faker->boolean(30);

        return [
            'name' => $this->faker->words(3, true) . ' ' . strtoupper($this->faker->bothify('?###')),
            'sku' => strtoupper($this->faker->bothify('??-####-??')),
            'category' => $this->faker->randomElement($categories),
            'description' => $this->faker->paragraph(),
            'price' => $this->faker->randomFloat(2, 50, 15000),
            'stock' => $this->faker->numberBetween(0, 500),
            'is_new_launch' => $isNewLaunch,
            'launch_date' => $isNewLaunch ? $this->faker->dateTimeBetween('-30 days', '+60 days') : null,
            'status' => $this->faker->randomElement(['active', 'active', 'active', 'inactive', 'coming_soon']),
            'enquiry_count' => $this->faker->numberBetween(0, 120),
            'created_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
