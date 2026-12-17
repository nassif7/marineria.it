import { Stack } from 'expo-router'
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator'
import { ToastProvider } from '@gluestack-ui/core/toast/creator'

// This group is presented as a native fullScreenModal, which sits above the root overlay layer,
// so toasts/overlays portaled to the root would render hidden behind it. Give the modals their
// own overlay + toast layer so they show on top of the modal screen.
export default function ModalsLayout() {
  return (
    <OverlayProvider>
      <ToastProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="notifications" />
          <Stack.Screen name="offer/[offerId]" />
          <Stack.Screen name="cv/[crewId]" />
        </Stack>
      </ToastProvider>
    </OverlayProvider>
  )
}
