import { vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import TabBalance from '../TabBalance';
import GlobalContext from '../../../contexts/GlobalContext';

// The real Table: these tests check which amount ends up under which heading (SPEC §2.5, K2-K6).
vi.mock('../../Charts/LineChart', () => ({ default: () => null }));

const t = (key) => key;
const renderDaily = (balanceUntilDate) => {
  render(
    <GlobalContext.Provider value={{ t }}>
      <TabBalance
        bankTotal={0}
        balance={[]}
        yearlyBalance={[]}
        balanceUntilDate={balanceUntilDate}
        monthlyExpensesUntilDay={[]}
        t={t}
      />
    </GlobalContext.Provider>
  );
  const table = screen.getByText('dailyBalanceTable').closest('.table-container');
  const texts = (selector) => [...table.querySelectorAll(selector)].map((el) => el.textContent);
  return { table, heads: texts('th'), cells: texts('tbody td') };
};

// In the order the procedure returns them: the two new columns go after the running total.
const day = {
  date_movement: '2026-11-05',
  dayly_difference: 610,
  running_total: 12500,
  incomes: 1500,
  expenses: 890,
  currency: 'COP',
  user: 'someone',
};

describe('TabBalance, daily table', () => {
  it('shows the incomes and expenses of the day before its balance and the total', () => {
    const { heads, cells } = renderDaily([day]);
    expect(heads).toEqual(['date', 'incomes', 'expenses', 'Balance', 'total']);
    expect(cells).toEqual(['2026-11-05', '1,500.00', '890.00', '610.00', '12,500.00']);
  });

  it('keeps balance and total under their headings with data from before the two columns', () => {
    const { incomes: _incomes, expenses: _expenses, ...old } = day;
    const { cells } = renderDaily([old]);
    expect(cells).toEqual(['2026-11-05', '0.00', '0.00', '610.00', '12,500.00']);
  });

  it('a selected income and expense add up as a net', () => {
    const { table } = renderDaily([day]);
    const [, income, expense] = table.querySelectorAll('tbody td');
    fireEvent.click(income, { ctrlKey: true });
    fireEvent.click(expense, { ctrlKey: true });
    expect(within(screen.getByRole('status')).getByText('netCells 610.00')).toBeInTheDocument();
  });
});
