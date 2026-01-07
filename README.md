# 💰 Expense Tracker

A modern, intuitive expense tracking application built with React and Tailwind CSS. Track your spending, analyze your expenses by category, and maintain better financial awareness with persistent local storage.



## ✨ Features
- **Add Expenses** - Quickly log expenses with amount, description, category, and date
- **Categorization** - Organize expenses into predefined categories (Food, Transport, Entertainment, Bills, Shopping, Health, Other)
- **Smart Filtering** - Filter expenses by category for focused analysis
- **Visual Summary Dashboard** - View total expenses, monthly spending, and top spending category at a glance
- **Persistent Storage** - All data saved locally in browser using localStorage
- **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices
- **Intuitive UI** - Clean, modern interface with smooth animations and interactions
- **Date Tracking** - Full date support with date picker for accurate expense logging
- **Quick Delete** - Remove expenses with a single click

## 🚀 Live Demo

[View Live Demo](https://gleaming-dragon-75d598.netlify.app/)) *(Update with your deployment URL)*

## 🛠️ Technologies Used
- **React 19** - UI library for building interactive interfaces
- **Vite** - Next-generation frontend build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful, consistent icon set
- **date-fns** - Modern JavaScript date utility library
- **LocalStorage API** - Browser storage for data persistence

## 📋 Prerequisites
Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [npm](https://www.npmjs.com/) (v7.0.0 or higher) or [yarn](https://yarnpkg.com/)

## 🔧 Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/PearlPerfect/web-expense-tracker.git
   cd expense-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Tailwind CSS Vite plugin**
   ```bash
   npm install -D @tailwindcss/vite
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
expense-tracker/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx    # Category filtering component
│   │   ├── ExpenseForm.jsx       # Form for adding expenses
│   │   ├── ExpenseItem.jsx       # Individual expense display
│   │   ├── ExpenseList.jsx       # List of all expenses
│   │   └── Summary.jsx           # Summary dashboard cards
│   ├── utils/
│   │   └── storage.js            # LocalStorage utility functions
│   ├── App.jsx                   # Main application component
│   ├── index.css                 # Global styles with Tailwind
│   └── main.jsx                  # Application entry point
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
└── README.md
```

## 🎯 Usage
### Adding an Expense
1. Enter the amount in the "Amount" field
2. Select a category from the dropdown
3. Add a description of the expense
4. Choose the date (defaults to today)
5. Click "Add Expense"

### Filtering Expenses
- Click on any category button to filter expenses
- Click "All" to view all expenses

### Deleting an Expense
- Click the trash icon next to any expense to remove it
- Deletion is permanent (consider adding confirmation in future updates)

### Viewing Summary
- **Total Expenses**: Shows cumulative spending across all time
- **This Month**: Displays current month's total spending
- **Top Category**: Highlights your highest spending category with total amount

## 🔨 Build for Production
Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The build artifacts will be stored in the `dist/` directory.

## 🚢 Deployment
### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Deploy to GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 🎨 Customization

### Adding New Categories
Edit the `CATEGORIES` array in `src/components/ExpenseForm.jsx`:

```javascript
const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Health', 'Other', 'YourNewCategory'];
```

### Changing Colors
Update category colors in `src/components/ExpenseItem.jsx`:

```javascript
const categoryColors = {
  Food: 'bg-green-100 text-green-800',
  YourNewCategory: 'bg-orange-100 text-orange-800'
};
```

### Modifying Summary Cards

Edit gradient colors in `src/components/Summary.jsx`:
```javascript
<div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-lg">
```

## 🐛 Known Issues
- LocalStorage has a ~5-10MB limit (sufficient for thousands of expenses)
- Data is device-specific (not synced across devices)
- Private browsing mode may not persist data

## 🔮 Future Enhancements
- [ ] Edit existing expenses
- [ ] Export data to CSV/Excel
- [ ] Data visualization with charts
- [ ] Budget setting and alerts
- [ ] Recurring expenses
- [ ] Multi-currency support
- [ ] Cloud sync with user authentication
- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Income tracking
- [ ] Monthly/yearly reports
- [ ] Receipt image upload

## 🤝 Contributing
Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author
- GitHub: [@PearlPerfect](https://github.com/PearlPerfect)
- LinkedIn: [Imo Emmanuel Udoh](https://www.linkedin.com/in/imo-udoh-747347197/)
- Email: perfectpearl2030@gmail.com

## 🙏 Acknowledgments

- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vite](https://vitejs.dev/)
---

⭐ If you found this project helpful, please consider giving it a star!

**Built with ❤️ using React and Tailwind CSS**
