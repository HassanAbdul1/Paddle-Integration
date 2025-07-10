# Calculate monthly payments based on loan amount, interest rate, and duration.

def calculate_monthly_payment(loan_amount, annual_interest_rate, loan_duration):
    monthly_interest_rate = (annual_interest_rate / 100) / 12
    
    if monthly_interest_rate == 0:
        return loan_amount / loan_duration
    
    monthly_payment = loan_amount * (monthly_interest_rate * (1 + monthly_interest_rate) ** loan_duration) / ((1 + monthly_interest_rate) ** loan_duration - 1)
    return monthly_payment
    
loan_amount = float(input("Please enter the loan amount: $"))
annual_interest_rate = float(input("Please enter the interest rate: "))
loan_duration = int(input("Please enter the duration of the loan: "))

monthly_payment = calculate_monthly_payment(loan_amount, annual_interest_rate, loan_duration)

print(f"Your monthly payment is: ${monthly_payment: .2f}")