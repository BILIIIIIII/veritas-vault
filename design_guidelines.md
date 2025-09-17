# Veritas Vault Design Guidelines

## Design Approach: Reference-Based (Security/Professional Tools)
Drawing inspiration from secure professional tools like 1Password, Bitwarden, and Signal, emphasizing trust, security, and clean functionality over flashy aesthetics.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary** (Default):
- Background: 220 15% 8% (Deep dark blue-gray)
- Surface: 220 12% 12% (Elevated surfaces)
- Primary: 200 100% 60% (Professional blue for trust)
- Text: 220 10% 95% (High contrast white)
- Success: 140 60% 55% (Encrypted/secure states)
- Warning: 35 85% 65% (Attention states)
- Danger: 0 70% 60% (Error states)

**Light Mode** (Optional):
- Background: 220 20% 98%
- Surface: 220 15% 100%
- Primary: 200 100% 45%
- Text: 220 20% 15%

### B. Typography
**Primary Font**: Inter (Google Fonts)
- Headers: 600 weight, 1.2 line height
- Body: 400 weight, 1.5 line height
- Code/Hashes: JetBrains Mono, 400 weight

**Font Sizes**:
- Hero: 3xl-4xl
- Section headers: xl-2xl
- Body: base
- Captions: sm

### C. Layout System
**Tailwind Spacing Units**: Consistent use of 4, 8, 12, and 16 units
- Container max-width: 4xl (56rem)
- Card padding: p-8
- Section spacing: space-y-12
- Component margins: m-4, m-8

### D. Component Library

**Core UI Elements**:
- **Upload Zone**: Large dotted border area with subtle hover states
- **Progress Indicators**: Minimalist progress bars with percentage
- **Hash Display**: Monospace code blocks with copy functionality
- **Status Badges**: Rounded pills for encrypted/verified states
- **Cards**: Subtle shadows, rounded corners (lg), dark surfaces

**Navigation**:
- Clean header with logo and minimal navigation
- Breadcrumb trails for multi-step processes

**Forms**:
- Floating labels on dark inputs
- Clear validation states
- Secure input styling for sensitive fields

**Data Displays**:
- **Receipt Cards**: Professional layout showing hash, timestamp, file info
- **Key Cards**: Secure styling for private keys with reveal/hide toggle
- **Status Indicators**: Clear visual feedback for upload states

**Overlays**:
- Modal dialogs with backdrop blur
- Toast notifications for success/error states
- Confirmation dialogs for sensitive actions

### E. Visual Treatment

**Security-First Aesthetic**:
- Subtle gradients: Dark blue to darker blue (220 15% 8% to 220 18% 5%)
- Minimal shadows: Focus on depth through color contrast
- Sharp, clean edges with subtle rounded corners
- Professional iconography from Heroicons

**Interactive Elements**:
- Hover states: Subtle brightness increases
- Focus states: Clear blue outline rings
- Disabled states: Reduced opacity (50%)
- Loading states: Subtle pulse animations

## Images
**No Hero Image**: This is a utility-focused application. Instead, use a clean header with the Veritas Vault logo and tagline.

**Icon Usage**: 
- Shield icons for security features
- Lock icons for encryption
- Document icons for file operations
- Checkmark icons for verification states

**Illustrations** (Optional):
- Simple line art showing the encryption/storage process
- Minimal diagrams explaining the dual-output system
- Keep all illustrations monochromatic to maintain professional tone

## Key Principles
1. **Trust Through Simplicity**: Clean, uncluttered interface builds user confidence
2. **Security Visibility**: Make encryption and verification processes visually clear
3. **Professional Workflow**: Design for focused, task-oriented use by journalists
4. **Minimal Cognitive Load**: Single-purpose screens with clear next steps
5. **Dark-First Design**: Optimized for extended use in various lighting conditions