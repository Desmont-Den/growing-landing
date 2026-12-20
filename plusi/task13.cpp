#include <iostream>
using namespace std;

int main() {
    double x[8];
    for (int j = 0; j < 8; j++)
        cin >> x[j];

    for (int i = 1; i <= 8; i++) {
        for (int j = 0; j < 8; j++) {
            double value = 1;
            for (int k = 0; k < i; k++)
                value *= x[j];
            cout << value << " ";
        }
        cout << endl;
    }
    return 0;
}