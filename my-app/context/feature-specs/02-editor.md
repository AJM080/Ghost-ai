We need the base chrome components that frame every editor screen - the top navbar and te left sidebar shell. These will be reused and extended in every chapter that follows.

### Editor NavBar

Create "components/editor/editor-navbar.tsx".

Requirements:
- fixed-height top navbar
- left, center, and right sections
- left section contains sidebar toggle button
- use "PanelLeftOpen" / "PanelLeftClose" icons based on sidebar state
- right section stays empty for now 
- dark background with subtle buttom border

### Proyect Sidebar

Create "components/editor/proyect-sidebar.tsx".

Requirements:

- sidebar should float above the editor canvas 
- opening it should not push page content
- slides in from the left
- accepts "isOpen" prop
- header with "Proyects" title + close button
- shadcn "Tabs":
    - My Proyects
    - Shared
- both tabs show empty placeholder state 
- full-width "New Proyect" button at the bottom with "Plus" icon

### Dialog Pattern 

Use the existing color tokens from "global.css" for dialog styling 

Support:

- title
- description
- footer actions

Do  not build actual dialogs yet.

### Check when done 

- new components compile without TypeScript errors
- no lint errors
- dialog pattern is ready for future use