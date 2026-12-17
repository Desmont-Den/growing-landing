
#include <iostream>
using namespace std;

int main() {
    const int r = 5, c = 2;
    int a[r][c] = {
        {1, 2},
        {5, 6},
        {4, 9},
        {8, 0},
        {7, 11}
    };

    for (int i = 0; i < r - 1; i++) {
        for (int j = 0; j < r - 1 - i; j++) {
            if (a[j][1] > a[j + 1][1]) {
                for (int k = 0; k < c; k++) {
                    int temp = a[j][k];
                    a[j][k] = a[j + 1][k];
                    a[j + 1][k] = temp;
                }
            }
        }
    }

    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++)
            cout << a[i][j] << " ";
        cout << endl;
    }

    return 0;
}
