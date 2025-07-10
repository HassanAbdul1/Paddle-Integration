import requests

API_KEY = "pdl_live_apikey_01jzr3sjs912eygnqstcg1x6a3_CvsX3FXE8F6BWMen9MFHX8_ACX"  # Use your new API key from Paddle

def create_checkout_link(user_id, plan_id):
    """
    Calls Paddle API to create a checkout URL for a given user and plan.
    """
    payload = {
        "vendor_auth_code": API_KEY,
        "product_id": plan_id,
        "passthrough": str(user_id)  # Track user ID so you know who paid
    }
    response = requests.post("https://vendors.paddle.com/api/2.0/product/generate_pay_link", data=payload)
    data = response.json()

    if not data.get("success"):
        raise Exception(f"Paddle error: {data}")

    return data["response"]["url"]

def verify_webhook(body):
    """
    Placeholder function to verify Paddle webhook. Will implement properly on Day 2.
    """
    return True
