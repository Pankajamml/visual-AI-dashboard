<?php

namespace Database\Factories;

use App\Models\SocialPost;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SocialPost>
 */
class SocialPostFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $platforms = ['facebook', 'instagram', 'linkedin', 'twitter'];
        $status = $this->faker->randomElement(['draft', 'scheduled', 'published', 'published', 'published']);
        $publishedAt = $status === 'published' ? $this->faker->dateTimeBetween('-3 months', 'now') : null;

        return [
            'title' => $this->faker->sentence(6),
            'content' => $this->faker->paragraphs(2, true),
            'platform' => $this->faker->randomElement($platforms),
            'status' => $status,
            'scheduled_at' => $status === 'scheduled' ? $this->faker->dateTimeBetween('now', '+30 days') : null,
            'published_at' => $publishedAt,
            'likes' => $publishedAt ? $this->faker->numberBetween(10, 2000) : 0,
            'comments' => $publishedAt ? $this->faker->numberBetween(0, 300) : 0,
            'shares' => $publishedAt ? $this->faker->numberBetween(0, 500) : 0,
            'reach' => $publishedAt ? $this->faker->numberBetween(500, 50000) : 0,
            'ai_generated' => $this->faker->boolean(40),
            'created_at' => $this->faker->dateTimeBetween('-3 months', 'now'),
        ];
    }
}
