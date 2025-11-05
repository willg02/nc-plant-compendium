# 🌿 North Carolina Plant Compendium

A professional, interactive plant catalog for landscape design and plant installation services in North Carolina's Piedmont region.

## 📋 Project Overview

This compendium serves as both a client-facing tool and a portfolio piece, showcasing 30 carefully curated native and ornamental plants suitable for USDA Hardiness Zones 7a-8a (North Carolina Piedmont).

### Key Features

- **🔍 Advanced Filtering**: Search and filter by native status, plant type, sun requirements, and water needs
- **🌱 30 Curated Plants**: Mix of NC native species and popular ornamental plants
- **📱 Fully Responsive**: Works beautifully on desktop, tablet, and mobile devices
- **🦋 Wildlife Information**: Details on pollinator value and ecosystem benefits
- **🏪 Supplier Integration**: Links to local North Carolina nurseries
- **💚 Professional Design**: Botanical aesthetic with smooth animations

## 🎯 Business Use Cases

1. **Client Consultations**: Help clients select appropriate plants during design meetings
2. **Landscape Planning**: Quick reference for sun, water, and soil requirements
3. **Inventory Coordination**: Foundation for future real-time inventory integration
4. **Portfolio Showcase**: Demonstrates Vue.js and UX design skills
5. **Educational Tool**: Teach clients about native vs. non-native plants

## 🛠️ Technical Stack

- **Vue 3 (CDN)**: Reactive filtering and state management
- **Vanilla JavaScript**: Plant database and application logic
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **HTML5**: Semantic markup and accessibility features

## 📂 Project Structure

```
nc-plant-compendium/
├── index.html              # Main application page
├── css/
│   └── compendium.css     # Complete styling system
├── js/
│   ├── plants-data.js     # 30-plant database
│   └── app.js             # Vue application logic
└── README.md              # This file
```

## 🌿 Plant Categories

### Native Plants (18 species)
- **Trees**: Eastern Redbud, Flowering Dogwood, Southern Magnolia, River Birch
- **Shrubs**: Oakleaf Hydrangea, Inkberry Holly, Winterberry Holly, Sweetshrub, American Beautyberry, Buttonbush, Dwarf Yaupon Holly
- **Perennials**: Purple Coneflower, Black-Eyed Susan, Butterfly Weed, Joe Pye Weed
- **Grasses**: Little Bluestem, Switchgrass
- **Vines**: Carolina Jessamine, Coral Honeysuckle

### Ornamental Plants (12 species)
- **Trees**: Japanese Maple, Crape Myrtle
- **Shrubs**: Camellia, Knock Out Rose
- **Perennials**: Liriope, Mondo Grass, Hosta, Daylily, Sedum, Autumn Fern

## 🚀 Future Enhancements

### Phase 1: Inventory Integration (Planned)
- **Google Sheets API**: Real-time inventory updates from suppliers
- **Availability Badges**: "In Stock", "Low Stock", "Out of Season" indicators
- **Notification System**: Email alerts when requested plants become available

### Phase 2: Advanced Features
- **Plant Combinations**: Suggest companion plants for design cohesion
- **Seasonal Interest Calendar**: Visual timeline of bloom periods and fall color
- **Growing Zone Calculator**: GPS-based microclimate recommendations
- **Photo Gallery**: Multiple images per plant showing seasonal changes

### Phase 3: Business Tools
- **Client Project Planner**: Save plant selections to custom client lists
- **Pricing Integration**: Connect with supplier pricing APIs
- **PDF Export**: Generate plant lists with specifications for clients
- **Admin Panel**: Add/edit plants and update availability

## 📊 Plant Data Structure

Each plant includes:
- Common and scientific names
- Plant type (tree, shrub, perennial, grass, vine)
- Native status for NC
- Sun requirements (full sun, partial shade, full shade)
- Water needs (low, medium, high)
- Hardiness zone
- Mature size and growth rate
- Soil preferences
- Detailed description
- Special features (deer resistance, drought tolerance, etc.)
- Wildlife value
- High-quality images

## 🏪 Supplier Integration

Currently features 4 trusted NC nurseries:
- **Niche Gardens** (Chapel Hill) - Native plant specialists
- **Plant Delights Nursery** (Raleigh) - Rare perennials
- **Camellias of Fayetteville** - Trees and shrubs
- **Carolina Native Nursery** (Burnsville) - Exclusively native plants

## 💡 Inventory Integration Strategy

### Recommended Approach: Hybrid System

1. **Supplier Spreadsheet Updates** (Weekly)
   - Suppliers update shared Google Sheet with inventory counts
   - Use Google Sheets API to fetch data
   - Cache locally for performance
   - Display "As of [date]" timestamp

2. **Manual Override System**
   - Admin can mark plants as "seasonal" or "unavailable"
   - Override trumps automated data
   - Useful for weather events or supply chain issues

3. **Client Contact Integration**
   - "Check Availability" buttons trigger templated emails to suppliers
   - Include plant specs and client contact info
   - Track inquiries for popular plants

### Alternative: Direct API Integration
- Many nursery POS systems (GardenCenterPOS, Hortis) offer APIs
- Requires partnership agreements with suppliers
- Real-time data but more complex implementation

## 🎨 Design Philosophy

- **Botanical Color Palette**: Forest greens, sage, earth tones
- **Nature-Inspired**: Organic shapes, soft shadows, natural textures
- **Professional Yet Approachable**: Trustworthy for clients, beautiful for portfolio
- **Information Hierarchy**: Quick overview → detailed specs → action items

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column, stacked filters)
- **Tablet**: 768px - 1023px (2-column grid)
- **Desktop**: ≥ 1024px (3-4 column grid)

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast text
- Reduced motion support for animations
- Focus indicators on all interactive elements

## 📧 Contact

For professional plant installation and landscape design services:
- **Email**: info@yourplantcompany.com
- **Focus Area**: North Carolina Piedmont region
- **Specialization**: Native plant integration, sustainable landscaping

## 📄 License

Created for professional business use and portfolio showcase.

---

**Built with** 🌱 **care for North Carolina's native ecosystems**
