import { FC } from 'react'
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X, Info, Headphones, UserPen } from 'lucide-react-native'
import { useTranslation } from 'react-i18next'
import { C } from '@/components/appUI/tokens'
import { supportTeam } from '@/api'
import ContactSupport from '@/components/common/ContactSupport'
import { useAuthBrowser } from '@/hooks'
import { useCrew } from '@/Providers/CrewProvider'

interface IProfileNotPublishedModal {
  visible: boolean
  onClose: () => void
}

const ProfileNotPublishedModal: FC<IProfileNotPublishedModal> = ({ visible, onClose }) => {
  const {
    t,
    i18n: { language },
  } = useTranslation(['offer-screen', 'common'])
  const { top, bottom } = useSafeAreaInsets()
  const { crew: user } = useCrew()
  const { openUrl } = useAuthBrowser()
  // Same profile page as the "review your profile" link in NotApplicableModal.
  const handleUpdateProfile = () => openUrl(`https://www.marineria.it/${language}/CV.aspx?idutente=${user?.iduser}`)

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[pm.container, { paddingTop: top }]}>
        <View style={pm.header}>
          <Text style={pm.headerTitle}>{t('profile-not-published', { ns: 'offer-screen' })}</Text>
          <Pressable style={pm.closeBtn} onPress={onClose}>
            <X size={16} color={C.ink2} strokeWidth={2.5} />
          </Pressable>
        </View>

        <View style={{ padding: 20 }}>
          <View style={pm.infoBox}>
            <Info size={18} color={C.ink3} strokeWidth={1.8} />
            <Text style={pm.infoText}>{t('profile-not-published-description', { ns: 'offer-screen' })}</Text>
          </View>
        </View>

        <View style={[pm.footer, { paddingBottom: bottom + 12 }]}>
          <Pressable style={pm.primaryBtn} onPress={handleUpdateProfile}>
            <UserPen size={18} color="#FFFFFF" strokeWidth={2} />
            <Text style={pm.primaryBtnText}>{t('update-your-profile', { ns: 'offer-screen' })}</Text>
          </Pressable>
          <ContactSupport
            title={t('contact-support', { ns: 'common' })}
            supportTeam={supportTeam}
            renderTrigger={({ onPress }) => (
              <Pressable style={pm.secondaryBtn} onPress={onPress}>
                <Headphones size={18} color={C.orange} strokeWidth={2} />
                <Text style={pm.secondaryBtnText}>{t('contact-support', { ns: 'common' })}</Text>
              </Pressable>
            )}
          />
          <Pressable style={pm.closeAction} onPress={onClose}>
            <Text style={pm.closeActionText}>{t('close', { ns: 'common' })}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

const pm = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.hair,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: C.ink,
    letterSpacing: -0.2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: C.hair2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    backgroundColor: C.field,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
    color: C.ink2,
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.hair,
    gap: 10,
  },
  primaryBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: C.orange,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.orange,
    backgroundColor: C.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: C.orange,
  },
  closeAction: {
    height: 50,
    borderRadius: 14,
    backgroundColor: C.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeActionText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
})

export default ProfileNotPublishedModal

ProfileNotPublishedModal.displayName = 'ProfileNotPublishedModal'
