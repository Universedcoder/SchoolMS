from django.shortcuts import render

def landing(request):
    return render(request, "LandingPage.html")
def login(request):
    return render(request, "login.html")

def parentsdashboard(request):
    return render(request, "P-S_View/dashboard.html")
