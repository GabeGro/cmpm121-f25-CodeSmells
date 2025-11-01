# Section 5 – Refactoring Code Smells in Practice

## Code Smells:

1. Mysterious Names: many of the variables in this program are named in ways that convey zero meaning. If the program were to expand, a new dev would have no idea
   what any of them mean without hunting them down inside an already cluttered program. The fix is to rename them using VSCode's f2 function to a more appropriate name
   that actually represents the purpose of the variable.

2. Shotgun Surgery: there's a couple different buttons that all require a not-inconsequencial amount of code to get up and running. It gets difficult to keep track of the more
   buttons and features get added to the program. The fix is to extract the similar blocks into their own functions, like the html would go into one and the vent listerners would go into another.

3. Duplicated Code: inside the button event listeners, there are three lines of code that get repeated every single time a button is pressed that update the HTML. If, in the
   future, you want to add more buttons, it gets pretty menial to repeat these same lines of code every single time. The fix is to extract these lines to their own separate function and instead call the function anytime you want to update the HTML.
