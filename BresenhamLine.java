import java.awt.*;
import javax.swing.*;

public class BresenhamLine extends JPanel {

    // Method to draw a line using Bresenham's algorithm
    public void drawLineBresenham(Graphics g, int x1, int y1, int x2, int y2) {
        int dx = x2 - x1;
        int dy = y2 - y1;
        int p = 2 * dy - dx;
        int x = x1;
        int y = y1;

        // Draw the first point
        g.drawRect(x, y, 1, 1);

        while (x < x2) {
            x++;
            if (p < 0) {
                p += 2 * dy;
            } else {
                y++;
                p += 2 * (dy - dx);
            }
            // Draw each point of the line
            g.drawRect(x, y, 1, 1);
        }
    }

    // Override paintComponent to draw the line
    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        // Example usage
        drawLineBresenham(g, 0, 0, 80, 50); // Adjust values as needed
    }

    // Create a window to display the line
    public static void main(String[] args) {
        JFrame frame = new JFrame();
        BresenhamLine linePanel = new BresenhamLine();
        frame.add(linePanel);
        frame.setSize(400, 400);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}
