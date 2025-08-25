import ExpenseForm from './components/ExpenseForm';

function Header() {
  return (
    <Header>
      <h1>Expense Tracker</h1>
      <nav>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Expense Form</a></li>
            <li><a href="#">Expense Item</a></li> 
            <li><a href="#">Expense List</a></li> 
            <li><a href="#">Expense Summary</a></li>
        </ul>
      </nav>
    </Header>
  );
}

export default Header;