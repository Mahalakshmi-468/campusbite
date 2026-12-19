DELIVERY, PLATFORM, TAX = 30, 5, 0.05
def bill(subtotal: float) -> dict:
    d = DELIVERY if subtotal > 0 else 0
    p = PLATFORM if subtotal > 0 else 0
    t = round(subtotal * TAX)
    return {"subtotal": subtotal, "delivery": d, "platform_fee": p, "tax": t, "total": subtotal + d + p + t}
