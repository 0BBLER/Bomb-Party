#include <ranges>
import std;

using namespace std;

int main() {
	vector<string> lines;
	unordered_map<string, int> frequencies; //for letter combo frequencies

	string line; //for getting input

	//run from the main dir
	filesystem::path wordsPath = filesystem::current_path() / "data" / "dict.txt";
	filesystem::path outputPath = filesystem::current_path() / "data" / "freq.txt";
	ifstream file(wordsPath);

	//get all lines
	while (getline(file, line)) {
		lines.push_back(line);
	}
	println("Loaded {} words", lines.size());
	file.close();

	//something probably went wrong if no words were loaded
	if (lines.size() < 1) {
		println("No words were found!");
		return -1;
	}

	println("Loading combos...");

	//get all combos from words
	for (const string& word : lines) {
		//go from 0 to length-2 inclusive because letter combos are only 2 or 3 letters
		for (int i = 0; i < word.length() - 1; i++) {
			if (i < word.length() - 2) {
				//letters left >= 3
				frequencies[word.substr(i, 3)]++;
			}

			//add 2 letter combo
			frequencies[word.substr(i, 2)]++;
		}
	}

	println("Yay done with {} combos", frequencies.size());

	vector<pair<string, int>> sortedFrequencies = frequencies | views::as_rvalue | ranges::to<vector<pair<string, int>>>();

	ranges::sort(sortedFrequencies, [](const auto& a, const auto& b) {
		return a.second > b.second;
		});

	println("Writing file...");

	ofstream outFile(outputPath);
	for (const pair<string, int> freq : sortedFrequencies) {
		outFile << freq.second << " " << freq.first << "\n";
	}
	outFile.close();

	println("File written");

	return 0;
}