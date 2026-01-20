# air_matrix
air_matrix design

## SCSS Setup

### Installation
```bash
npm install
```

### Watch and Compile SCSS
```bash
npm run scss
```
This will watch all SCSS files in `assets/scss/` and automatically compile them to `assets/css/` with the same name.

### File Structure

**SCSS Files:**
- `assets/scss/main.scss` - Your custom styles
- `assets/scss/utility.scss` - Bootstrap, Bootstrap Icons, and Fonts

**CSS Files (auto-generated):**
- `assets/css/main.css` - Compiled from main.scss
- `assets/css/utility.css` - Compiled from utility.scss
- `assets/css/fonts/` - Bootstrap Icons font files

### Usage in HTML
```html
<!-- Bootstrap, Icons, and Fonts -->
<link rel="stylesheet" href="assets/css/utility.css">
<!-- Your custom styles -->
<link rel="stylesheet" href="assets/css/main.css">
```