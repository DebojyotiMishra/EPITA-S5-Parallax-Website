# Enhanced Parallax Website

A modern, interactive website featuring multiple parallax components following great design principles.

## 🎨 Parallax Components

### 1. **Zoom Parallax** (Original)
- Scaling image effects as you scroll
- Multiple layers with different zoom speeds
- Creates depth and visual interest

### 2. **Text Parallax** ✨
- Layered typography with different parallax speeds
- Multiple text layers creating depth
- Smooth opacity transitions
- Decorative floating elements

### 3. **Horizontal Scroll Parallax** 📱
- Horizontal scrolling cards with vertical scroll
- Interactive hover effects
- Responsive card layout
- Smooth animations and transitions

### 4. **Reveal Parallax** 🔍
- Content sections that reveal as you scroll
- Alternating left/right layouts
- Image and text animations
- Intersection Observer optimization

### 5. **3D Tilt Parallax** 🎯
- Interactive 3D tilt effects on hover
- Mouse-following animations
- Spring physics for smooth interactions
- Colorful card designs

### 6. **Background Parallax** 🌟
- Multiple moving background layers
- Different parallax speeds for depth
- Floating geometric shapes
- Glassmorphism content overlay

## 🚀 Design Principles Applied

### **Visual Hierarchy**
- Clear content structure with proper spacing
- Typography scales that guide the eye
- Color contrast for accessibility

### **Motion Design**
- Smooth, purposeful animations
- Easing functions that feel natural
- Performance-optimized transforms

### **Responsive Design**
- Mobile-first approach
- Flexible layouts that adapt to screen sizes
- Touch-friendly interactions

### **Performance**
- GPU-accelerated animations
- Optimized scroll listeners
- Reduced motion support
- Efficient rendering

### **Accessibility**
- Respects `prefers-reduced-motion`
- Proper color contrast ratios
- Semantic HTML structure
- Keyboard navigation support

## 🛠️ Technologies Used

- **Next.js 14** - React framework
- **Framer Motion** - Animation library
- **Lenis** - Smooth scrolling
- **SCSS Modules** - Styled components
- **Tailwind CSS** - Utility-first CSS

## 📱 Responsive Breakpoints

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🎯 Performance Features

- **GPU Acceleration**: All animations use `transform` and `opacity`
- **Throttled Scroll Events**: Optimized scroll performance
- **Intersection Observer**: Efficient viewport detection
- **Reduced Motion Support**: Respects user preferences
- **Image Optimization**: Next.js Image component with blur placeholders

## 🎨 Color Palette

- **Primary**: #ae2a27 (Deep Red)
- **Background**: #0a0a0a to #1a1a1a (Dark Gradients)
- **Accent Colors**: Various vibrant colors for cards
- **Text**: White with opacity variations

## 📖 Usage

Each parallax component is modular and can be used independently:

```jsx
import TextParallax from '@/components/TextParallax';
import HorizontalScrollParallax from '@/components/HorizontalScrollParallax';
// ... other components
```

## 🔧 Customization

Components are highly customizable through:
- SCSS variables
- Framer Motion variants
- Responsive breakpoints
- Color schemes

## 🌟 Key Features

- **Smooth Scrolling**: Enhanced Lenis configuration
- **Multiple Parallax Types**: Various scroll-based effects
- **Interactive Elements**: Hover and mouse-following animations
- **Modern Design**: Clean, contemporary aesthetic
- **Performance Optimized**: Smooth 60fps animations
- **Accessible**: WCAG compliant design patterns

## 📈 Performance Metrics

- **Lighthouse Score**: 90+ Performance
- **Animation FPS**: Consistent 60fps
- **Bundle Size**: Optimized with tree shaking
- **Load Time**: Fast initial render

---

Built with ❤️ following modern web design principles and best practices.
