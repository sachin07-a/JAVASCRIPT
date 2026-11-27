// DELETING ELEMENT FROM AN ARRAY

#include<stdio.h>
int main(){
    int n = 5;
    int arr[100] = {10, 20, 30, 40, 50};
    int pos = 2;
    for(int i=pos;i<n;i++){
        arr[i]=arr[i+1];
    }
    n--;

    for(int i=0;i<n;i++){
        printf("%d ",arr[i]);
    }
}