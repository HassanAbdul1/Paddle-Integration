from fastapi import FastAPI, Request
from paddle import create_checkout_link, verify_webhook

app = FastAPI()

@app.post("/create-checkout")
async def create_checkout(user_id: int, plan_id: int):
    """
    Endpoint to create Paddle checkout URL.
    """
    checkout_url = create_checkout_link(user_id, plan_id)
    return {"checkout_url": checkout_url}


@app.post("/webhook")
async def webhook(request: Request):
    """
    Endpoint to handle Paddle webhook callbacks.
    """
    body = await request.body()
    verified = verify_webhook(body)

    if verified:
        # In Day 2: Update your database with subscription status here
        print("Webhook verified and processed")
        return {"message": "Webhook processed successfully"}
    else:
        print("Webhook verification failed")
        return {"message": "Verification failed"}
