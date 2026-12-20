#include <iostream>
using namespace std;
int main() {
    int a[3][4] = {
    {2, 8, 1, 4},
    {7, 3, 15, 6},
    {9, 5, 11, 0}
    };
    int maxValue = a[0][0], row = 0, col = 0;
    
    for(int i = 0; i < 3; i++) {
      for(int j = 0; j < 4; j++) {
        if (a[i][j] > maxValue) {
            maxValue = a[i][j];
            row = i;
            col = j;
        }
    }
}
    cout << "Максимум: " << maxValue << endl;
    cout << "Строка: " << row + 1 << endl;
    cout << "Столбец: " << col + 1 << endl;
    return 0;
}