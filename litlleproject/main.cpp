#include<iostream>
using namespace std;
int main(){
    int numberofroom(0);
    int numberofroom2(0);
    const int smallcharge(30);
    const int largecharge(60);
    cout<<"welcome to frank carpet cleaning"<<endl;
    cout<<"\n enter number of small room ";
    cin>>numberofroom;
    cout<<"\n enter number of large room ";
    cin>>numberofroom2;
    cout<<"\nEstimate for carpet cleaning service"<<endl;
    cout<<"number of small room "<<numberofroom<<" number of large room"<<numberofroom2<<endl;
    cout<<"cost:$"<<(numberofroom*smallcharge+numberofroom2*largecharge)<<endl;
    cout<<"tax:$"<<(numberofroom*smallcharge+numberofroom2*largecharge)*0.06<<endl;
    cout<<"total:$"<<(numberofroom*smallcharge+numberofroom2*largecharge)+(numberofroom*smallcharge+numberofroom2*largecharge)*0.06<<endl;
    cout<<"==================================================="<<endl;
    return 0;
}