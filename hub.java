class hub{
    public int add(int a, int b){
    return a+b;
    }
  public class bobo{
    public static void main(String[] args) {
        int c=10;
        int d=20;
        hub f=new hub();
        int g=f.add(c,d);
        System.out.println("Sum is:"+g);
    }
  }
}