<?php

namespace Database\Factories;

use App\Models\Enquiry;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Enquiry>
 */
class EnquiryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $products = ['Industrial Pump X200', 'Steel Valve 4"', 'Control Panel Pro', 'Conveyor Belt B5', 'Safety Switch 3A', 'Hydraulic Cylinder HC10', 'LED Industrial Light', 'Flow Meter FM500'];
        $sources = ['website', 'phone', 'email', 'referral', 'trade_show'];

        return [
            'reference' => 'ENQ-' . strtoupper($this->faker->bothify('##??##')),
            'client_name' => $this->faker->name(),
            'email' => $this->faker->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'product_interest' => $this->faker->randomElement($products),
            'message' => $this->faker->paragraph(),
            'status' => $this->faker->randomElement(['new', 'in_progress', 'quoted', 'won', 'lost']),
            'priority' => $this->faker->randomElement(['low', 'medium', 'high']),
            'estimated_value' => $this->faker->randomFloat(2, 500, 50000),
            'source' => $this->faker->randomElement($sources),
            'followed_up_at' => $this->faker->optional(0.6)->dateTimeBetween('-30 days', 'now'),
            'created_at' => $this->faker->dateTimeBetween('-6 months', 'now'),
        ];
    }
}
