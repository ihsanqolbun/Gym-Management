<?php

namespace Tests\Feature;

use App\Models\Membership;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MembershipEditPageAccessTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    private function makeMembership(): Membership
    {
        $member = User::factory()->create(['role' => 'member']);

        return Membership::factory()->create(['user_id' => $member->id]);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $membership = $this->makeMembership();

        $this->get("/memberships/{$membership->id}/edit")->assertRedirect(route('login'));
    }

    public function test_member_and_owner_cannot_open_edit_page(): void
    {
        $membership = $this->makeMembership();

        foreach (['member', 'owner'] as $role) {
            $user = User::factory()->create(['role' => $role]);

            $this->actingAs($user)->get("/memberships/{$membership->id}/edit")->assertForbidden();
        }
    }

    public function test_admin_and_developer_can_open_edit_page(): void
    {
        $membership = $this->makeMembership();

        foreach (['admin', 'developer'] as $role) {
            $user = User::factory()->create(['role' => $role]);

            $this->actingAs($user)->get("/memberships/{$membership->id}/edit")->assertOk();
        }
    }
}