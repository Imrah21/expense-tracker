function ExpenseForm() {
  return (
    <form>
      <div>
        <label htmlFor="title">Title</label>
        <input type="text" id="title" name="title" />
      </div>
      <div>
        <label htmlFor="amount">Amount</label>
        <input type="number" id="amount" name="amount" min="0.01" step="0.01" />
      </div>
      <div>
        <label htmlFor="date">Date</label>
        <input type="date" id="date" name="date" min="2019-01-01" max="2022-12-31" />
      </div>
      <div>
        <button type="submit">Add Expense</button>
        <button type="button">Cancel</button>
      </div>
    </form>
  );
}

export default ExpenseForm;