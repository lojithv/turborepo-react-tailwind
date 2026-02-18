import { useToggle } from "@repo/hooks";
import { Button } from "@repo/ui";
import { SettingsSection } from "../components/settings-section";
import { ToggleRow } from "../components/toggle-row";

export function SettingsPage() {
  const [emailNotif, toggleEmailNotif] = useToggle(true);
  const [pushNotif, togglePushNotif] = useToggle(false);
  const [darkMode, toggleDarkMode] = useToggle(false);
  const [analytics, toggleAnalytics] = useToggle(true);
  const [twoFactor, toggleTwoFactor] = useToggle(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
        <p className="mt-1 text-gray-500">Manage your workspace preferences and configuration.</p>
      </div>

      <div className="space-y-6">
        <SettingsSection title="Notifications" description="Choose how you receive updates.">
          <ToggleRow
            label="Email notifications"
            description="Receive build and deploy alerts via email"
            enabled={emailNotif}
            onToggle={toggleEmailNotif}
          />
          <ToggleRow
            label="Push notifications"
            description="Get browser push notifications for CI status"
            enabled={pushNotif}
            onToggle={togglePushNotif}
          />
        </SettingsSection>

        <SettingsSection title="Appearance" description="Customize the look and feel.">
          <ToggleRow
            label="Dark mode"
            description="Switch between light and dark themes"
            enabled={darkMode}
            onToggle={toggleDarkMode}
          />
        </SettingsSection>

        <SettingsSection title="Privacy & Security" description="Control data and access settings.">
          <ToggleRow
            label="Usage analytics"
            description="Help improve the product by sharing anonymous usage data"
            enabled={analytics}
            onToggle={toggleAnalytics}
          />
          <ToggleRow
            label="Two-factor authentication"
            description="Add an extra layer of security to your account"
            enabled={twoFactor}
            onToggle={toggleTwoFactor}
          />
        </SettingsSection>

        <div className="flex justify-end gap-3">
          <Button variant="secondary">Cancel</Button>
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
