# 📖 BaseModal Usage Guide

## Quick Reference for Building Modals

---

## Basic Usage

```typescript
import BaseModal from "@/components/modal/BaseModal";

<BaseModal
  isOpen={isOpen}
  onClose={handleClose}
  title="Modal Title"
>
  {/* Your content here */}
</BaseModal>
```

---

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | **required** | Controls modal visibility |
| `onClose` | `() => void` | **required** | Callback when modal closes |
| `title` | `string` | `undefined` | Modal header title |
| `children` | `ReactNode` | **required** | Modal content |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| "full"` | `"md"` | Modal width |
| `showCloseButton` | `boolean` | `true` | Show X button in header |
| `preventClose` | `boolean` | `false` | Prevent closing (loading states) |
| `footer` | `ReactNode` | `undefined` | Footer content (actions) |

---

## Size Options

```typescript
sm:   max-w-sm   (384px)
md:   max-w-md   (448px)  ← default
lg:   max-w-lg   (512px)
xl:   max-w-xl   (576px)
full: max-w-full (with margin)
```

---

## Common Patterns

### 1. Simple Modal (Info/Alert)

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Information"
  size="sm"
>
  <p>This is a simple informational modal.</p>
</BaseModal>
```

### 2. Form Modal

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Create Item"
  size="md"
  footer={
    <div className="flex justify-end space-x-3">
      <button onClick={onClose}>Cancel</button>
      <button type="submit" form="my-form">Save</button>
    </div>
  }
>
  <form id="my-form" onSubmit={handleSubmit}>
    {/* Form fields */}
  </form>
</BaseModal>
```

### 3. Loading Modal (Non-Dismissible)

```typescript
<BaseModal
  isOpen={isLoading}
  onClose={() => {}}
  title="Loading..."
  size="sm"
  showCloseButton={false}
  preventClose={true}
>
  <div className="flex justify-center py-8">
    <Loader2 className="h-8 w-8 animate-spin" />
  </div>
</BaseModal>
```

### 4. List/Selection Modal

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Select Item"
  size="lg"
>
  <div className="space-y-2">
    {items.map(item => (
      <button
        key={item.id}
        onClick={() => handleSelect(item)}
        className="w-full text-left p-4 hover:bg-gray-50 rounded-lg"
      >
        {item.name}
      </button>
    ))}
  </div>
</BaseModal>
```

### 5. Confirmation Modal

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Confirm Action"
  size="sm"
  footer={
    <div className="flex justify-end space-x-3">
      <button onClick={onClose}>Cancel</button>
      <button onClick={handleConfirm} className="bg-red-600 text-white">
        Delete
      </button>
    </div>
  }
>
  <p>Are you sure you want to delete this item? This action cannot be undone.</p>
</BaseModal>
```

---

## Mobile Behavior

### Automatic Mobile Optimization:

**Mobile (< 640px):**
- Slides up from bottom
- Full width
- Rounded top corners only
- Touch-friendly spacing
- Sticky header/footer

**Desktop (≥ 640px):**
- Centers on screen
- Constrained width (based on size)
- Fully rounded corners
- Hover states
- Scale animation

**No extra code needed - it's automatic!**

---

## Accessibility Features (Built-in)

✅ Focus trap (can't tab outside modal)  
✅ ESC key to close  
✅ Click backdrop to close  
✅ ARIA labels  
✅ Keyboard navigation  
✅ Screen reader support  

---

## Styling Guidelines

### Content Spacing

```typescript
// ✅ Good - Let BaseModal handle padding
<BaseModal ...>
  <div className="space-y-4">
    {/* Content */}
  </div>
</BaseModal>

// ❌ Bad - Don't add extra padding
<BaseModal ...>
  <div className="p-6 space-y-4"> {/* BaseModal already adds padding */}
    {/* Content */}
  </div>
</BaseModal>
```

### Footer Actions

```typescript
// ✅ Good - Responsive button group
<BaseModal
  footer={
    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3">
      <button className="w-full sm:w-auto">Cancel</button>
      <button className="w-full sm:w-auto">Save</button>
    </div>
  }
>
```

### Scrollable Content

```typescript
// ✅ Good - BaseModal handles scrolling automatically
<BaseModal ...>
  <div className="space-y-4">
    {longList.map(item => <Item key={item.id} />)}
  </div>
</BaseModal>

// Content area has max-height and overflow-y-auto built-in
```

---

## Real Examples from Codebase

### CreatePostModal (lg size, with footer)

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Create Post"
  size="lg"
  showCloseButton={true}
  footer={
    <div className="flex items-center justify-end space-x-3">
      <button onClick={onClose}>Cancel</button>
      <button type="submit" form="create-post-form">Post</button>
    </div>
  }
>
  <form id="create-post-form" onSubmit={handleSubmit}>
    {/* Form fields */}
  </form>
</BaseModal>
```

### FollowListModal (lg size, search + list)

```typescript
<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title={type === "following" ? "Following" : "Followers"}
  size="lg"
  showCloseButton={true}
>
  {/* Search Bar */}
  <div className="mb-4">
    <input type="text" ... />
  </div>

  {/* User List */}
  <div className="space-y-3">
    {users.map(user => <UserCard key={user.id} />)}
  </div>
</BaseModal>
```

---

## Common Mistakes to Avoid

### ❌ Don't do this:

```typescript
// 1. Adding your own Dialog wrapper
<Dialog>  {/* BaseModal already has this */}
  <BaseModal ...>
```

```typescript
// 2. Fighting with built-in padding
<BaseModal ...>
  <div className="p-0 -m-6">  {/* Don't fight the padding */}
```

```typescript
// 3. Manual mobile detection
const isMobile = window.innerWidth < 640;  {/* BaseModal handles this */}
<BaseModal size={isMobile ? "full" : "lg"}>
```

```typescript
// 4. Custom scroll containers
<BaseModal ...>
  <div className="overflow-y-auto max-h-[500px]">  {/* BaseModal handles scrolling */}
```

---

## Performance Tips

### 1. Lazy Load Modal Content

```typescript
const [isOpen, setIsOpen] = useState(false);

// ✅ Good - Only load when needed
{isOpen && (
  <BaseModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
    <ExpensiveComponent />
  </BaseModal>
)}
```

### 2. Memoize Heavy Components

```typescript
const ModalContent = memo(({ data }) => {
  // Heavy rendering logic
});

<BaseModal ...>
  <ModalContent data={data} />
</BaseModal>
```

### 3. Reset Form State on Close

```typescript
const handleClose = () => {
  setFormData(initialState);  // Reset state
  onClose();
};

<BaseModal onClose={handleClose} ...>
```

---

## Testing Checklist

When you create a new modal, test:

### Desktop:
- [ ] Opens centered
- [ ] Correct size
- [ ] Close button works
- [ ] ESC key closes
- [ ] Backdrop click closes
- [ ] Content scrolls if long
- [ ] Footer stays at bottom
- [ ] Hover states work

### Mobile:
- [ ] Slides from bottom
- [ ] Full width
- [ ] Touch targets ≥44px
- [ ] Keyboard doesn't break layout
- [ ] Scroll works smoothly
- [ ] Close button accessible

### Accessibility:
- [ ] Focus moves into modal
- [ ] Can't tab outside
- [ ] ESC closes
- [ ] Screen reader announces title
- [ ] All buttons have labels

---

## When NOT to Use BaseModal

Use the original `Modal.tsx` (alert modal) for:
- ✅ Simple alerts ("Success!", "Error!")
- ✅ Confirmations with Yes/No
- ✅ Loading states with spinner
- ✅ Event-driven toasts

Use `BaseModal` for:
- ✅ Forms
- ✅ Lists/selections
- ✅ Content viewing
- ✅ Multi-step flows
- ✅ Any complex UI

---

## Quick Start Template

```typescript
"use client";

import { useState } from "react";
import BaseModal from "@/components/modal/BaseModal";

export default function MyModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      <BaseModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="My Modal"
        size="md"
      >
        <p>Modal content goes here</p>
      </BaseModal>
    </>
  );
}
```

---

**Happy modal building! 🎉**

