
import React, { useMemo } from 'react';
import { Transaction, DashboardSettings as AppDashboardSettings, TransactionCategory, TransactionType } from '../../types'; 

interface DashboardStatsProps {
    transactions: Transaction[];
    wishlistCount: number;
    settings: AppDashboardSettings; 
    currencySymbol: string;
}



const ClockIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);
const ArrowTrendingDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0c3.182-.55 6.085-1.85 8.399-3.627M16.5 12V8.25h3.75M3 3l3 3m0 0h3m-3 0V3" />
    </svg>
);
const ArrowTrendingUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.286 4.286a11.948 11.948 0 0 0 4.306-6.43l.776-2.898m0 0 3.182.55M16.5 7.5V12h3.75M3 21l3-3m0 0h3m-3 0V21" />
    </svg>
);
const CalendarDaysIconMini: React.FC<React.SVGProps<SVGSVGElement>> = (props) => ( 
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M5.75 2a.75.75 0 0 1 .75.75V4h7V2.75a.75.75 0 0 1 1.5 0V4h.25A2.75 2.75 0 0 1 18 6.75v8.5A2.75 2.75 0 0 1 15.25 18H4.75A2.75 2.75 0 0 1 2 15.25v-8.5A2.75 2.75 0 0 1 4.75 4H5V2.75A.75.75 0 0 1 5.75 2ZM4.5 6.75A1.25 1.25 0 0 0 3.25 8v8.5A1.25 1.25 0 0 0 4.5 17.75h11A1.25 1.25 0 0 0 16.75 16.5V8A1.25 1.25 0 0 0 15.5 6.75h-11Z" clipRule="evenodd" />
        <path d="M8.75 10.25a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1-.75-.75v-1ZM7.25 12.5a.75.75 0 0 0-.75.75v1a.75.75 0 0 0 .75.75h1a.75.75 0 0 0 .75-.75v-1a.75.75 0 0 0-.75-.75h-1ZM10 12.5A.75.75 0 0 1 10.75 11.75h1a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1-.75-.75v-1ZM12.75 10.25a.75.75 0 0 1 .75-.75h1a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1-.75-.75v-1Z" />
    </svg>
);
const LightBulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3 .378A6.75 6.75 0 0112 10.5c-1.248 0-2.392.394-3.372.981m6.744 0c1.327.634 2.256 1.985 2.256 3.519v.228a3.75 3.75 0 01-.625 2.082m-13.5 0A3.75 3.75 0 013.75 16.5v-.228c0-1.534.929-2.885 2.256-3.519m13.5 0V10.5A2.25 2.25 0 0012 8.25c-1.015 0-1.89.682-2.148 1.603m4.296.002c.03.001.059.002.088.002a.75.75 0 01.75.75v.251a3.75 3.75 0 01-3.75 3.75V18a2.25 2.25 0 01-2.25-2.25m12.25-8.25V5.625a2.25 2.25 0 00-2.25-2.25H6.375a2.25 2.25 0 00-2.25 2.25v1.909M12 18V9.75m0-1.5V5.25" />
    </svg>
);
const PresentationChartLineIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h12A2.25 2.25 0 0 0 20.25 14.25V3M3.75 21h16.5M16.5 3.75h.008v.008H16.5V3.75Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12.75h7.5m-7.5 3h4.5m1.875-7.5a1.125 1.125 0 1 1-2.25 0 1.125 1.125 0 0 1 2.25 0Z" />
  </svg>
);


const StatCard: React.FC<{title: string; icon: React.ReactNode; children: React.ReactNode; className?: string}> = ({title, icon, children, className=""}) => (
    <div className={`bg-card p-4 rounded-lg shadow-card flex flex-col transition-transform-shadow interactive-lift ${className}`}>
        <div className="flex items-center text-muted mb-2">
            {icon}
            <h3 className="ml-2 text-sm font-semibold uppercase tracking-wider">{title}</h3>
        </div>
        <div className="flex-grow">{children}</div>
    </div>
);

const DashboardStats: React.FC<DashboardStatsProps> = ({ transactions, wishlistCount, settings, currencySymbol }) => {
    const quickStatsData = useMemo(() => {
        const totalTransactions = transactions.length;
        const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0); 
        const avgAmount = totalTransactions > 0 ? totalAmount / totalTransactions : 0;
        
        let daysTracked = 0;
        if (transactions.length > 0) {
            const dates = transactions.map(t => new Date(t.date).setHours(0,0,0,0));
            const uniqueDays = new Set(dates).size;
            daysTracked = uniqueDays;
        }

        return {
            totalTransactions,
            avgAmount,
            daysTracked
        };
    }, [transactions]);
    
    const smartInsight = useMemo(() => {
        if (transactions.length === 0) {
            return "Start adding transactions to see insights!";
        }
        const expenseCategories: { [key: string]: number } = {};
        transactions.filter(t => t.type === TransactionType.EXPENSE).forEach(t => {
            const categoryName = t.category.toString();
            expenseCategories[categoryName] = (expenseCategories[categoryName] || 0) + 1;
        });
        if (Object.keys(expenseCategories).length === 0) {
            return "No expenses logged yet for insights.";
        }
        const mostFrequentCategory = Object.entries(expenseCategories).sort((a,b) => b[1] - a[1])[0];
        return `Your most frequent spending category is "${mostFrequentCategory[0]}".`;

    }, [transactions]);


  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {settings.showRecentTransactions.visible && (
        <StatCard title="Recent" icon={<ClockIcon className="w-5 h-5" />}>
            {transactions.length > 0 ? 
                transactions.slice(0, settings.showRecentTransactions.itemCount).map(t => (
                    <p key={t.id} className="text-xs truncate py-0.5">{t.description} ({currencySymbol}{t.amount.toFixed(2)})</p>
                )) : 
                <p className="text-muted text-sm">None</p>
            }
        </StatCard>
      )}
      {settings.showTopExpenses.visible && (
        <StatCard title="Top Expenses" icon={<ArrowTrendingDownIcon className="w-5 h-5 text-danger" />}>
            <p className="text-muted text-sm">Data N/A</p> 
            <p className="text-xs text-muted mt-1">(Highest: N/A)</p>
        </StatCard>
      )}
      {settings.showTopIncomeSource.visible && (
        <StatCard title="Top Income" icon={<ArrowTrendingUpIcon className="w-5 h-5 text-success" />}>
            <p className="text-muted text-sm">Data N/A</p> 
            <p className="text-xs text-muted mt-1">(Highest: N/A)</p>
        </StatCard>
      )}
      
      
      {settings.showAvgDailySpend && (
        <StatCard title="Avg Daily Spend" icon={<CalendarDaysIconMini className="w-5 h-5" />} className="sm:col-span-2 lg:col-span-1">
         <p className="text-2xl font-bold text-card-foreground">{currencySymbol}0.00</p> 
         <p className="text-xs text-muted">this month</p>
         <p className="text-xs text-muted mt-1">(Largest: N/A)</p>
         {settings.showSavingsGoal && <a href="#" className="text-xs text-primary hover:underline mt-2 block">Set a savings goal</a>}
      </StatCard>
      )}

      
      {settings.showQuickStats && (
        <StatCard title="Quick Stats" icon={<PresentationChartLineIcon className="w-5 h-5" />}>
            <div className="space-y-1.5 text-sm">
                <div className="flex justify-between"><span>TOTAL TRANS:</span> <span className="font-semibold">{quickStatsData.totalTransactions}</span></div>
                <div className="flex justify-between"><span>AVG AMOUNT:</span> <span className="font-semibold">{currencySymbol}{quickStatsData.avgAmount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>DAYS TRACKED:</span> <span className="font-semibold">{quickStatsData.daysTracked}</span></div>
                {settings.showWishlistSummary && <div className="flex justify-between"><span>WISHLIST ITEMS:</span> <span className="font-semibold">{wishlistCount}</span></div>}
            </div>
        </StatCard>
      )}
      
       <StatCard title="Smart Insights" icon={<LightBulbIcon className="w-5 h-5 text-amber-500" />}>
        <p className="text-muted text-sm">{smartInsight}</p> 
        <p className="text-xs text-amber-600 mt-1">AI-powered insights coming soon!</p>
      </StatCard>
    </section>
  );
};

export default DashboardStats;