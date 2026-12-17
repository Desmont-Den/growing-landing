#include <iostream>
using namespace std;

int main() {
    const int r = 3, c = 4;
    int a[r][c] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {4, 9, 2, 7}
    };

    for (int i = 0; i < c - 1; i++)
        for (int j = 0; j < c - 1 - i; j++)
            if (a[2][j] < a[2][j + 1])
                for (int k = 0; k < r; k++) {
                    int temp = a[k][j];
                    a[k][j] = a[k][j + 1];
                    a[k][j + 1] = temp;
                }

    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++)
            cout << a[i][j] << " ";
        cout << endl;
    }
    return 0;
}


