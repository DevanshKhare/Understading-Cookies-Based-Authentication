from fastapi import FastAPI, Response, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/login")
async def login(response: Response):
    token = "bwvbpwvg"

    response.set_cookie(
        key="auth_token",
        value=token,
        httponly=True, #Prevents JavaScript from accessing the cookie. protects from XSS (cross-site scripting) If you set this flag, the cookie cannot be read or modified using document.cookie
        samesite="lax", #Prevents CSRF (Cross Site Request Forgery) attacks. It controsl whether cookies are sent when requests come from another site.
        secure=False #Protects agains man-in-the-middle attack, this is to make sure cookie only sent over https not http bcz in https things are secure.
    )
    return {"message": "Login successful", "token": token}

@app.get("/profile")
async def profile(request: Request):
    print("request", request.cookies)
    token = request.cookies.get("auth_token")
    if not token:
        return {"error": "Not authenticated"}
    return {"message": "You are authenticated via cookie!", "token": token}