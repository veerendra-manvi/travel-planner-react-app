# Travel Planner - Sample Data & Usage Examples

## Sample Trips to Create

### Trip 1: Paris Summer Vacation

**Basic Info:**
- Trip Name: Paris Summer Vacation
- Destination: Paris, France
- Start Date: 2024-06-01
- End Date: 2024-06-07
- Budget: $3000

**Day 1 Activities:**
- Activity: Arrive at Charles de Gaulle Airport
  - Location: Paris, France
  - Notes: Take RER B train to city center

- Activity: Check-in at Hotel
  - Location: Marais District
  - Notes: Hotel Le Marais, 5-minute walk from metro

- Activity: Evening Stroll
  - Location: Seine River
  - Notes: Walk along the river, dinner at local café

**Day 2 Activities:**
- Activity: Visit Eiffel Tower
  - Location: Champ de Mars
  - Notes: Book tickets online in advance, go early morning

- Activity: Lunch at Café
  - Location: Trocadéro
  - Notes: Great views of Eiffel Tower

- Activity: Musée du Louvre
  - Location: Louvre Museum
  - Notes: Book timed entry, focus on Mona Lisa and Venus de Milo

**Day 3 Activities:**
- Activity: Notre-Dame Cathedral
  - Location: Île de la Cité
  - Notes: Currently under restoration, view from outside

- Activity: Sainte-Chapelle
  - Location: Île de la Cité
  - Notes: Beautiful stained glass windows

- Activity: Latin Quarter Exploration
  - Location: Left Bank
  - Notes: Bookstores, cafés, and street performers

**Checklist Items:**
- Passport
- Travel Insurance
- Euros (cash)
- Credit Cards
- Hotel Reservations
- Flight Tickets
- Comfortable Walking Shoes
- Lightweight Jacket
- Sunscreen
- Camera
- Adapter (EU plug)
- Medications

---

### Trip 2: Tokyo Adventure

**Basic Info:**
- Trip Name: Tokyo Adventure
- Destination: Tokyo, Japan
- Start Date: 2024-07-15
- End Date: 2024-07-25
- Budget: $4500

**Day 1 Activities:**
- Activity: Arrive at Narita Airport
  - Location: Narita International Airport
  - Notes: Take Narita Express to Tokyo Station

- Activity: Check-in at Hotel
  - Location: Shinjuku
  - Notes: Hotel Gracery Shinjuku

- Activity: Explore Shinjuku
  - Location: Shinjuku District
  - Notes: Neon lights, restaurants, shopping

**Day 2 Activities:**
- Activity: Senso-ji Temple
  - Location: Asakusa
  - Notes: Tokyo's oldest temple, arrive early

- Activity: Nakamise Shopping Street
  - Location: Asakusa
  - Notes: Traditional souvenirs and snacks

- Activity: Sumida River Cruise
  - Location: Asakusa
  - Notes: Evening cruise with city views

**Day 3 Activities:**
- Activity: Shibuya Crossing
  - Location: Shibuya
  - Notes: World's busiest pedestrian crossing

- Activity: Meiji Shrine
  - Location: Shibuya
  - Notes: Peaceful forest shrine

- Activity: Harajuku Fashion District
  - Location: Harajuku
  - Notes: Trendy shops and street fashion

**Day 4 Activities:**
- Activity: Mount Fuji Day Trip
  - Location: Hakone
  - Notes: Take train from Tokyo, visit Lake Ashi

- Activity: Hakone Open-Air Museum
  - Location: Hakone
  - Notes: Art museum with mountain views

**Checklist Items:**
- Passport
- Japan Rail Pass
- Travel Insurance
- Yen (cash)
- Credit Cards
- Hotel Reservations
- Flight Tickets
- Comfortable Walking Shoes
- Light Clothing (summer)
- Sunscreen
- Adapter (Type A plug)
- Medications
- Pocket WiFi or SIM Card
- Translation App

---

### Trip 3: New York City Weekend

**Basic Info:**
- Trip Name: NYC Weekend Getaway
- Destination: New York City, USA
- Start Date: 2024-08-10
- End Date: 2024-08-12
- Budget: $2000

**Day 1 Activities:**
- Activity: Arrive at JFK Airport
  - Location: JFK International Airport
  - Notes: Take AirTrain to Jamaica Station, then subway

- Activity: Check-in at Hotel
  - Location: Midtown Manhattan
  - Notes: Hotel near Times Square

- Activity: Times Square
  - Location: Times Square
  - Notes: Evening walk, see the lights

**Day 2 Activities:**
- Activity: Statue of Liberty
  - Location: Liberty Island
  - Notes: Book ferry tickets in advance

- Activity: Ellis Island
  - Location: Ellis Island
  - Notes: Immigration museum

- Activity: Brooklyn Bridge Walk
  - Location: Brooklyn Bridge
  - Notes: Walk from Manhattan to Brooklyn

- Activity: DUMBO Neighborhood
  - Location: Brooklyn
  - Notes: Instagram-worthy street art

**Day 3 Activities:**
- Activity: Central Park
  - Location: Central Park
  - Notes: Bethesda Terrace, Bow Bridge, Strawberry Fields

- Activity: Metropolitan Museum of Art
  - Location: Upper East Side
  - Notes: One of world's largest art museums

- Activity: Broadway Show
  - Location: Theater District
  - Notes: Book tickets in advance

**Checklist Items:**
- Passport/ID
- Travel Insurance
- USD Cash
- Credit Cards
- Hotel Reservations
- Flight Tickets
- Comfortable Walking Shoes
- Light Clothing
- Sunscreen
- Camera
- Medications
- MetroCard (subway pass)
- Broadway Show Tickets

---

## Usage Examples

### Creating a Trip Programmatically (for testing)

```javascript
// In browser console, you can manually add trips:
const trip = {
  tripName: "Beach Vacation",
  destination: "Maldives",
  startDate: "2024-12-20",
  endDate: "2024-12-27",
  budget: 5000
};

// This would be done through the UI normally
```

### Accessing Local Storage

```javascript
// View all trips in console:
JSON.parse(localStorage.getItem('trips'))

// Clear all trips:
localStorage.removeItem('trips')

// View specific trip:
const trips = JSON.parse(localStorage.getItem('trips'));
console.log(trips[0]);
```

### Testing Workflows

**Test 1: Create and Delete**
1. Create a trip
2. Go to Dashboard
3. Delete the trip
4. Confirm deletion

**Test 2: Search Functionality**
1. Create multiple trips
2. Go to Dashboard
3. Search by destination
4. Verify results filter correctly

**Test 3: Activity Management**
1. Create a trip
2. Add 3 activities on Day 1
3. Add 2 activities on Day 2
4. Edit one activity
5. Delete one activity
6. Verify activities are grouped by day

**Test 4: Checklist**
1. Go to Trip Details
2. Add 5 checklist items
3. Mark 2 as complete
4. Verify progress bar updates
5. Delete one item
6. Verify count updates

**Test 5: Responsive Design**
1. Open app on desktop
2. Resize browser to tablet size
3. Verify layout adjusts
4. Resize to mobile size
5. Verify hamburger menu appears
6. Test mobile navigation

---

## Feature Testing Checklist

### Home Page
- [ ] Hero section displays correctly
- [ ] Features section shows 3 cards
- [ ] Destinations section shows 6 cards
- [ ] CTA buttons work and navigate to create trip
- [ ] Responsive on mobile/tablet/desktop

### Create Trip Page
- [ ] Form displays all fields
- [ ] Validation works (try submitting empty)
- [ ] Date validation works (end before start)
- [ ] Budget validation works (negative numbers)
- [ ] Successful submission redirects to trip details
- [ ] Form is responsive

### Dashboard
- [ ] All trips display as cards
- [ ] Search filters by trip name
- [ ] Search filters by destination
- [ ] Delete button works with confirmation
- [ ] Empty state shows when no trips
- [ ] Trip count displays correctly
- [ ] Responsive on mobile/tablet/desktop

### Trip Details
- [ ] Trip information displays correctly
- [ ] Activities section shows all activities
- [ ] Activities grouped by day
- [ ] Add activity button opens modal
- [ ] Activity form validates
- [ ] Edit activity works
- [ ] Delete activity works with confirmation
- [ ] Checklist displays
- [ ] Add checklist item works
- [ ] Toggle completion works
- [ ] Progress bar updates
- [ ] Delete checklist item works
- [ ] Responsive on mobile/tablet/desktop

### Navigation
- [ ] Navbar displays on all pages
- [ ] Links navigate correctly
- [ ] Mobile menu appears on small screens
- [ ] Mobile menu closes when link clicked
- [ ] Logo links to home

---

## Performance Tips

1. **Limit Activities:** Keep activities under 50 per trip for best performance
2. **Checklist Size:** Keep checklist under 100 items
3. **Number of Trips:** App works smoothly with 20+ trips
4. **Browser Storage:** Local Storage limit is ~5-10MB per domain

---

## Troubleshooting Common Issues

### Issue: Data not saving
**Solution:** Check if Local Storage is enabled in browser settings

### Issue: Activities not showing
**Solution:** Refresh page, check browser console for errors

### Issue: Search not working
**Solution:** Ensure trip names/destinations are spelled correctly

### Issue: Mobile menu not closing
**Solution:** Hard refresh browser (Ctrl+Shift+R)

### Issue: Dates showing incorrectly
**Solution:** Check browser timezone settings

---

## Browser Developer Tools Tips

### View Local Storage
1. Open DevTools (F12)
2. Go to Application tab
3. Click Local Storage
4. Select your domain
5. Look for 'trips' key

### Debug State
1. Open Console tab
2. Type: `JSON.parse(localStorage.getItem('trips'))`
3. View trip structure

### Test Responsive Design
1. Open DevTools
2. Click device toggle (Ctrl+Shift+M)
3. Select different device sizes
4. Test all features

---

## Sample Data JSON Structure

```json
{
  "id": 1234567890,
  "tripName": "Paris Summer Vacation",
  "destination": "Paris, France",
  "startDate": "2024-06-01",
  "endDate": "2024-06-07",
  "budget": 3000,
  "activities": [
    {
      "id": 1234567891,
      "day": 1,
      "activity": "Visit Eiffel Tower",
      "location": "Champ de Mars",
      "notes": "Book tickets online in advance"
    }
  ],
  "checklist": [
    {
      "id": 1234567892,
      "text": "Passport",
      "completed": true
    }
  ],
  "createdAt": "2024-05-15T10:30:00.000Z"
}
```

---

**Happy Planning! 🌍✈️**
