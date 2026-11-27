#include <stdio.h>

int main() {
    int arr[100] = {10, 20, 30, 40, 50};
    int pos = 2, value = 25, n = 5;

    for (int i = n - 1; i > pos; i--) {
        arr[i + 1] = arr[i];
    }
    arr[pos]=value;
    n++;
    for(int i=0;i<n;i++){
        printf("%d ",arr[i]);
    }
} 
    