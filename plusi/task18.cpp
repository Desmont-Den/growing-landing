
#include <iostream>
using namespace std;

int main() {
    const int n = 5;
    int a[n][n] = {
        {1, 2, 3, 4, 5},
        {6, 7, 8, 9, 1},
        {2, 3, 4, 5, 6},
        {7, 8, 9, 1, 2},
        {3, 4, 5, 6, 7}
    };

    int b[n][n], c[n][n];

    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            b[i][j] = (j >= i) ? a[i][j] : a[j][i];
            c[i][j] = (j < i) ? a[i][j] : -a[i][j];
        }

    cout << "Матрица B:" << endl;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++)
            cout << b[i][j] << " ";
        cout << endl;
    }

    cout << "Матрица C:" << endl;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++)
            cout << c[i][j] << " ";
        cout << endl;
    }

    return 0;
}
