import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";
 
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logo: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
  },
  tagline: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 8,
  },
  formContainer: {
    width: '100%',
  },
  heading: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '800',
  },
  description: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    color: COLORS.white,
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    gap: 6,
  },
  registerText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  registerLink: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    color: COLORS.muted,
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 48,
  },

passwordContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: COLORS.surface,
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 10,
  paddingHorizontal: 14,
},

passwordInput: {
  flex: 1,
  color: COLORS.white,
  paddingVertical: 14,
  fontSize: 14,
},

passwordToggle: {
  color: COLORS.primary,
  fontSize: 12,
  fontWeight: '800',
  paddingLeft: 12,
},

forgotPassword: {
  alignSelf: 'flex-end',
  marginTop: 12,
  marginBottom: 20,
},

forgotPasswordText: {
  color: COLORS.primary,
  fontSize: 13,
  fontWeight: '600',
},

});
