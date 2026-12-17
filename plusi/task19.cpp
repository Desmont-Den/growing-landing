#include <iostream>
using namespace std;

int main() {
    const int n = 4;
    int c[n][n] = {
        {3, 2, 1, 4},
        {5, 9, 7, 8},
        {1, 6, 4, 2},
        {7, 3, 8, 6}
    };

    int maxValue = c[0][0], row = 0;
    for (int i = 1; i < n; i++) {
        if (c[i][i] > maxValue) {
            maxValue = c[i][i];
            row = i;
        }
    }

    cout << "Максимум диагонали: " << maxValue << endl;
    cout << "Строка: ";
    for (int j = 0; j < n; j++)
        cout << c[row][j] << " ";

    return 0;
}