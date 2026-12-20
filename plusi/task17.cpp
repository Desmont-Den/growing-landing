#include <iostream>
using namespace std;

int main() {
    int a[3];
    for (int i = 0; i < 3; i++)
        cin >> a[i];

    int b[3][3];
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            b[i][j] = a[i] - 3 * a[j];
            cout << b[i][j] << " ";
        }
        cout << endl;
    }
    return 0;
}

