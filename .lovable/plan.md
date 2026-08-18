# Plan: Admin Subscription Management

Create an admin interface to manage user subscriptions, allowing the admin to review requests, update membership status, and record plans.

## User Review

-   **Admin Dashboard Integration**: Add a new "Subscriptions" tab to the existing `/admin` page.
-   **User Listing**: Fetch and display all users with their current subscription status and plan type.
-   **Plan Management**:
    -   Ability to manually activate/deactivate subscriptions.
    -   Ability to change a user's plan (Monthly, Yearly, Lifetime).
    -   Ability to set/update the `current_period_end` date.
-   **Search & Filter**: Filter users by email or subscription status (Active, Pending, etc.).

## Technical Details

### Database Schema Updates
-   Ensure the `subscriptions` table is accessible and has proper RLS policies for admins.
-   Add `plan_type` and `status` management via the Admin UI.

### Frontend Changes
-   **Admin.tsx Refactor**:
    -   Add state for managing the active tab (Reports vs. Subscriptions).
    -   Implement the `Subscriptions` view with a table listing users.
    -   Create a "Manage Subscription" dialog/modal for editing user plans.
-   **API Integration**:
    -   Use Supabase client to perform UPSERT operations on the `subscriptions` table.
    -   Fetch `auth.users` via a stored procedure or by joining with a public profile table if one exists. Since we can't easily query `auth.users` directly from the client for all users, I will check if there's a profiles table or use the `subscriptions` table as the source of truth for users who have at least interacted with the pricing.

### Security
-   All subscription management logic will be gated behind the existing `has_role(auth.uid(), 'admin')` check.
-   Updates to the `subscriptions` table will be restricted to admins in RLS.

## Verification Plan

### Automated Tests
-   Not applicable for this manual admin feature, will rely on manual verification.

### Manual Verification
1.  Login as admin.
2.  Navigate to `/admin`.
3.  Switch to the "Subscriptions" tab.
4.  Verify that existing subscriptions are listed.
5.  Try updating a user's plan and status.
6.  Verify that the changes are reflected in the `subscriptions` table.
7.  Verify that the user now has access to premium reports on their end.
