
from django.shortcuts import render


def index(request):
    return render(request, 'index.html')

def get_login(request):
    return render(request, template_name='get_login.html')

def post_login(request):
    return render(request, template_name='post_login.html')


def submit(request):
    # print(request.method)
    # print(request.POST)
    # print(request.body)
    # print(request.content_type)
    if request.method == 'GET':
        uname = request.GET.get('userName')
        uemail = request.GET.get('email')
        return render(request, 'submit.html', context={'uname': uname, 'uemail': uemail})
    
    if request.method == 'POST':
        uname = request.POST.get('userName')
        uemail = request.POST.get('email')
        return render(request, 'submit.html', context={'uname': uname, 'uemail': uemail})