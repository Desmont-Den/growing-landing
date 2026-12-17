#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    const int n = 10;
    int a[n];
    srand(static_cast<unsigned>(time(0)));

    for (int i = 0; i < n; i++) {
        bool repeated;
        do {
            a[i] = 1 + rand() % 100;
            repeated = false;
            for (int j = 0; j < i; j++) {
                if (a[i] == a[j]) {
                    repeated = true;
                    break;
                }
            }
        } while (repeated);
    }

    for (int i = 0; i < n; i++)
        cout << a[i] << " ";

    return 0;
}