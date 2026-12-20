
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    const int n = 4, m = 5;
    int a[n][m];
    int count = 0;

    srand(static_cast<unsigned>(time(0)));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            a[i][j] = 1 + rand() % 30;
            cout << a[i][j] << " ";

            bool prime = true;

            if (a[i][j] < 2)
                prime = false;

            for (int d = 2; d * d <= a[i][j]; d++) {
                if (a[i][j] % d == 0) {
                    prime = false;
                    break;
                }
            }

            if (prime)
                count++;
        }
        cout << endl;
    }

    cout << "Количество простых чисел: " << count << endl;

    return 0;
}
