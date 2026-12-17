#include <iostream>
using namespace std;

int main() {
    const int n = 4;
    double a[n][n] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 1, 2, 3},
        {4, 5, 6, 7}
    };

    for (int i = 0; i < n; i++){
        for (int j = 0; j < n; j++){
            if (j >= i) {
                a[i][j] = 0;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++){
            cout << a[i][j] << " ";
        }
        cout << endl;
    }
    return 0;
}