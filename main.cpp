#include<iostream>
using namespace std;
int main(){
    bool cond1=true;
    bool cond2=true;
    bool cond3=false;

    if(cond1||cond2||cond3){
        cout<<"atleast one cond is true"<<endl;

    }
    else{
        cout<<"all cond are false"<<endl;
    }
  



    return 0;
}