from sqlalchemy import func

from app.database import SessionLocal
from app.models.revenue import Revenue
from app.models.expense import Expense

from app.services.llm_service import ask_ai


def generate_brief():

    db = SessionLocal()

    try:
        # Get total revenue
        total_revenue = (
            db.query(func.coalesce(func.sum(Revenue.amount), 0))
            .scalar()
        )

        # Get total expenses
        total_expenses = (
            db.query(func.coalesce(func.sum(Expense.amount), 0))
            .scalar()
        )

        # Calculate profit
        profit = total_revenue - total_expenses

        # Calculate profit margin
        if total_revenue > 0:
            profit_margin = (profit / total_revenue) * 100
        else:
            profit_margin = 0

        prompt = f"""
You are an AI executive business advisor for InsightIQ.

Analyze the following company financial data:

Total Revenue: {total_revenue:.2f}
Total Expenses: {total_expenses:.2f}
Profit: {profit:.2f}
Profit Margin: {profit_margin:.2f}%

Create a short executive summary for company management.

Include:
1. Overall financial situation
2. Whether profitability looks healthy
3. One or two recommended actions

Keep the response concise and professional.
"""

        ai_summary = ask_ai(prompt)

        return {
            "total_revenue": round(total_revenue, 2),
            "total_expenses": round(total_expenses, 2),
            "profit": round(profit, 2),
            "profit_margin": round(profit_margin, 2),
            "summary": ai_summary
        }

    finally:
        db.close()