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
    print("Webhook received! Data:", body.decode())

    # Simulate DB update
    user_id = "example_user_id"
    status = "active"
    update_user_subscription(user_id, status)

    return {"message": "Webhook processed successfully (test mode)"}


def update_user_subscription(user_id, status):
    # Simulated DB logic (for now just prints)
    print(f"🔄 Updating user {user_id} subscription status to: {status}")
