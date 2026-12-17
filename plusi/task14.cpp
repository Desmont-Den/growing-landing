
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    const int n = 4;
    int a[n][n] = {};

    srand(time(0));

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            a[i][j] = rand() % 3;
            a[j][i] = 2 - a[i][j];
        }
    }
        for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << a[i][j] << " ";
        }
        cout << endl;
    }

    int moreWins = 0;
    bool hasMajority = false;

    for (int i = 0; i < n; i++) {
        int wins = 0, losses = 0;

        for (int j = 0; j < n; j++) {
            if (i == j) continue;

            if (a[i][j] == 2) wins++;
            if (a[i][j] == 0) losses++;
        }

        if (wins > losses) {
            moreWins++;
        }

        if (losses == 0) {
            cout << "Без поражений: команда " << i + 1 << endl;
        }

        if (wins > (n - 1) / 2.0) {
            hasMajority = true;
            cout << "Большинство побед у команды " << i + 1 << endl;
        }
    }
    if (hasMajority == false) {
        cout << "Такой команды нет" << endl;
    } else  cout << "Побед больше чем поражений у " << moreWins << "-х команд" << endl;


    return 0;
}
