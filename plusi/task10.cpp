#include <iostream>
using namespace std;

int main() {
    int a[3][6] = {
        {3, 4, -5, -7, 0, -8},
        {1, 7, -11, -3, 11, -2},
        {-1, -2, -3, -33, -5, 6}
    };

    for(int j = 0; j < 6; j++) {
        double sum = 0, k = 0;

        for(int i = 0; i < 3; i++) {
            if(a[i][j] > 0) {
                k++;
                sum += a[i][j];
            }
        }

        if(k > 0) {
            cout << "Столбец: " << j + 1
                 << " Среднее: " << sum / k << endl;
        }
        else {
            cout << "Столбец: " << j + 1 
            << " Положительных элементов нет" << endl;
        }
    }

    return 0;
}